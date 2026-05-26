<?php
// Usage: php tools/find_missing_logs.php [--apply]
// Scans PHP files for catch blocks that don't have Log:: or logger() or error/alert calls.
// With --apply will insert a minimal Log::warning(...) at the top of the catch block if missing.

$apply = in_array('--apply', $argv, true);
$root = __DIR__ . '/..';
$finder = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root));
$phpFiles = [];
foreach ($finder as $f) {
    if (!$f->isFile()) continue;
    $path = $f->getPathname();
    if (strpos($path, DIRECTORY_SEPARATOR . 'vendor' . DIRECTORY_SEPARATOR) !== false) continue;
    if (preg_match('/\\.php$/', $path)) $phpFiles[] = $path;
}
$report = [];
foreach ($phpFiles as $file) {
    $code = file_get_contents($file);
    if (strpos($code, 'catch (') === false) continue;
    $tokens = token_get_all($code);
    $out = '';
    $i = 0;
    $modified = false;
    while (isset($tokens[$i])) {
        $t = $tokens[$i];
        if (is_array($t) && $t[0] === T_CATCH) {
            // collect until opening brace
            $j = $i;
            while (isset($tokens[$j]) && !($tokens[$j] === '{')) $j++;
            if (!isset($tokens[$j])) break;
            $start = $j; // position of {
            // find matching closing brace
            $level = 1; $k = $j+1;
            $hasLog = false;
            while (isset($tokens[$k]) && $level>0) {
                $tok = $tokens[$k];
                if ($tok === '{') $level++;
                if ($tok === '}') $level--;
                if (is_array($tok)) {
                    if ($tok[0] === T_STRING && in_array(strtolower($tok[1]), ['log','logger','error_log','report','dd','dump'])) {
                        $hasLog = true; break;
                    }
                    // look for ->error or ::error patterns
                    if ($tok[0] === T_VARIABLE || $tok[0] === T_STRING) {
                        // peek ahead
                        $peek = '';
                        for ($p=$k; $p<$k+6 && isset($tokens[$p]); $p++) {
                            $tk = $tokens[$p];
                            if (is_array($tk)) $peek .= $tk[1]; else $peek .= $tk;
                        }
                        if (preg_match('/(logger|\\\Log|\$logger|\$log).*->(error|warning|info)|\\\\Log::(error|warning|info)/i', $peek)) { $hasLog = true; break; }
                    }
                }
                $k++;
            }
            if (!$hasLog) {
                $report[] = $file;
                if ($apply) {
                    // naive insertion: find textual location of opening brace and insert Log::warning
                    $pattern = '/catch\s*\([^\)]*\)\s*\{/s';
                    $replacement = "$0\n        \\Log::warning('Exception caught', ['exception' => \\$e ?? null]);";
                    $new = preg_replace($pattern, $replacement, $code, 1);
                    if ($new !== null && $new !== $code) { file_put_contents($file, $new); $modified = true; }
                }
            }
            $i = $k;
        }
        $i++;
    }
}
$report = array_unique($report);
file_put_contents(__DIR__ . '/../reports/missing_logs.txt', implode(PHP_EOL, $report));
echo "Scanned " . count($phpFiles) . " files. Found " . count($report) . " catch blocks without obvious logging. See reports/missing_logs.txt\n";
if ($apply) echo "Applied changes where possible.\n";
