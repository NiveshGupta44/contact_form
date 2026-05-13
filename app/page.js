import { dbConnect } from "@/lib/db";
import {createContact} from "@/components/contact_form";
import ContactForm from "@/components/contact_form"; 
import Image from "next/image";

export default async function Home() {

  await dbConnect()
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ContactForm action={createContact}/>
    </div>
  );
}
