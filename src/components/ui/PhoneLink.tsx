import { driver } from "../../data/driver";

export default function PhoneLink() {
  return (
    <a
      href={`tel:${driver.phoneHref}`}
      className="text-sm text-black/60 underline-offset-4 hover:underline"
    >
      Or call {driver.phoneDisplay}
    </a>
  );
}
