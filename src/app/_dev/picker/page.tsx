import { notFound } from "next/navigation";
import data from "./pins.json";
import { Picker } from "./Picker";

export const metadata = { title: "Pick your style", robots: { index: false, follow: false } };

/** Dev-only mood picker: Jonathan taps the Pinterest designs he likes. Not part of the live site. */
export default function PickerPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <Picker pins={data.pins} prePicked={data.prePicked} />;
}
