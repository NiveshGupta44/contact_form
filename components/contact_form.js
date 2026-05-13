"use client";
import { submitContact } from '../actions/contact';

export default function ContactForm() {
  return (
    <div className="max-w-lg mx-auto mt-10 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Contact us</h1>
      <form action={submitContact} autoComplete="off" className="flex flex-col gap-4">
        <input 
          type="text" 
          name="name" 
          placeholder="Name" 
          required 
          className="border border-gray-300 rounded px-4 py-2 w-full"
        />
        <input 
          type="email" 
          name="email" 
          placeholder="Email" 
          required 
          className="border border-gray-300 rounded px-4 py-2 w-full"
        />
        <textarea 
          name="message" 
          placeholder="Message" 
          required 
          rows={5}
          className="border border-gray-300 rounded px-4 py-2 w-full"
        />
        <button 
          type="submit" 
          className="bg-yellow-500 text-white font-semibold py-2 rounded hover:bg-yellow-600 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}