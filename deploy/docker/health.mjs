try {
  const page = await fetch("http://127.0.0.1:3000/fa/", {
    redirect: "error",
    signal: AbortSignal.timeout(3500),
  });
  if (!page.ok || !(await page.text()).includes('lang="fa"')) process.exitCode = 1;
} catch {
  process.exitCode = 1;
}
