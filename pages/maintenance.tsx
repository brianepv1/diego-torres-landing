// pages/maintenance.tsx
export default function MaintenancePage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '4rem 1rem',
        backgroundColor: '#fff',
        color: '#1f2937',
        textAlign: 'center',
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif",
      }}
    >
      <p
        style={{
          fontWeight: 600,
          fontSize: '1rem',
          color: '#9ca3af', // gray-400
          margin: 0,
        }}
      >
        503
      </p>

      <h1
        style={{
          marginTop: '1rem',
          fontWeight: 700,
          fontSize: '2.25rem', // text-3xl
          lineHeight: 1.2,
          color: '#111827', // gray-900
        }}
      >
        Sitio en pausa
      </h1>

      <p
        style={{
          marginTop: '1.5rem',
          fontSize: '1rem',
          lineHeight: 1.75,
          color: '#4b5563', // gray-600
          maxWidth: '28rem',
        }}
      >
        Este sitio ha sido temporalmente pausado. Estaremos de regreso pronto.
      </p>

    </main>
  );
}
