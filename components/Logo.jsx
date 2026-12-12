
/* eslint-disable @next/next/no-img-element */
export default function Logo({ light = false }) {
  return (
    <img
      src={light ? "/images/logo-footer.png" : "/images/logo-header.png"}
      alt="Classic Furnishing"
      width={180}
      height={50}
      className="h-12 w-auto md:h-10"
    />
  );
}
