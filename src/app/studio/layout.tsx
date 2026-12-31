/** Its own root layout: no shop header, cart, styles or analytics in the Studio. */
export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body style={{ margin: 0, height: "100dvh" }}>{children}</body>
    </html>
  );
}
