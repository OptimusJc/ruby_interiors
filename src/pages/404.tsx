import Link from "next/link";

export default function Custom404() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
      }}
    >
      <div>
        <h1>404</h1>
        <p>Sorry, the page you're looking for doesn't exist.</p>

        <Link href="/">Go back home</Link>
      </div>
    </div>
  );
}
