'use server'
import contactModel from '../lib/models/contact';
import { dbConnect } from '../lib/db';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export async function submitContact(formData) {
    await dbConnect();
    await contactModel.create({
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message'),
    });
    redirect("/dashboard");
}

export async function updateStatus(id) {
    await dbConnect();
    await contactModel.findByIdAndUpdate(id, { status: "resolved" });
    revalidatePath("/")
}