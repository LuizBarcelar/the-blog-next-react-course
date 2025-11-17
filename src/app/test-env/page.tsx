export default function TestEnvPage() {
  return (
    <pre>
      {JSON.stringify(
        {
          ALLOW_LOGIN: process.env.ALLOW_LOGIN,
          LOGIN_USER: process.env.LOGIN_USER,
          LOGIN_PASS: process.env.LOGIN_PASS ? 'OK' : 'NÃO LIDO',
        },
        null,
        2
      )}
    </pre>
  );
}
