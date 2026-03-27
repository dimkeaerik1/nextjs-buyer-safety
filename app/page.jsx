import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Check the seller before you pay</h1>
      <p>Profile photos on classifieds are often stolen. A quick check takes a minute.</p>
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Use the marketplace's protected payment option.</small></p>
    </main>
  );
}
