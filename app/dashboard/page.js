import React from 'react'
import contact from '@/lib/models/contact';
import { dbConnect } from '@/lib/db';
import { StatusButton } from '@/components/status_button';

const Dashboard = async() => {
    await dbConnect();

    const data = await contact.find().lean();
    const contacts = Array.isArray(data) ? data : [];

    console.log("Contacts fetched:", contacts);

    return (
        <div className='p-10'>
            <h1 className='text-2xl mb-6'>Contact Messages</h1>
            {contacts.length === 0 ? (
                <p>No contacts found.</p>
            ) : (
                contacts.map((c) => (
                    <div key={c._id.toString()} className='border p-4 mb-4'>
                        <h3>{c.name}</h3>
                        <p>{c.email}</p>
                        <p>{c.message}</p>
                        {c.status ==="resolved"? <p className='text-green-400'>{c.status}</p> : <StatusButton id={c._id.toString()} />}
                        </div>
                ))
            )}
        </div>
    )
}

export default Dashboard;