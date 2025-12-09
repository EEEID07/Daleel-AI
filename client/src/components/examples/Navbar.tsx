import Navbar from "../Navbar";

export default function NavbarExample() {
  return <Navbar onCtaClick={() => console.log("CTA clicked")} />;
}
