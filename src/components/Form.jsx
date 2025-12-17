import { useState } from 'react';
import bgDesktop from '../assets/images/bg-intro-desktop.png';
import bgMobile from '../assets/images/bg-intro-mobile.png';
import errorIcon from '../assets/images/icon-error.svg';

export default function Form() {
    const [values, setValues] = useState({ firstName: '', lastName: '', email: '', password: '' });
    const [errors, setErrors] = useState({});

    // 1. Configuration Array: All field data lives here
    const inputs = [
        { id: 'firstName', placeholder: 'First Name', errorMsg: 'First Name cannot be empty' },
        { id: 'lastName',  placeholder: 'Last Name',  errorMsg: 'Last Name cannot be empty' },
        { id: 'email',     placeholder: 'Email Address', type: 'email', errorMsg: 'Looks like this is not an email' },
        { id: 'password',  placeholder: 'Password',   type: 'password', errorMsg: 'Password cannot be empty' }
    ];

    const handleChange = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: '' }); // Clear error on type
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        inputs.forEach(field => {
            const val = values[field.id].trim();
            // Check if empty OR if it's an email and regex fails
            if (!val || (field.type === 'email' && !emailRegex.test(val))) {
                newErrors[field.id] = field.errorMsg;
            }
        });

        setErrors(newErrors);
        if (!Object.keys(newErrors).length) alert('Success!');
    };

    return (
        <section className='min-h-screen w-full relative overflow-hidden bg-[#FF7A7A]'>
            <img src={bgMobile} alt="bg" className='absolute inset-0 md:hidden w-full h-full object-cover'/>
            <img src={bgDesktop} alt="bg" className='absolute inset-0 hidden md:block w-full h-full object-cover'/>

            <div className="relative container mx-auto px-6 py-20 text-center md:flex md:items-center md:px-8 lg:px-20 lg:py-40">
                <div className="mb-12 md:w-1/2 md:text-left text-white">
                    <h1 className='mb-6 text-[1.75rem] font-bold md:text-[3rem] leading-tight'>Learn to code by watching others</h1>
                    <p>See how experienced developers solve problems in real-time. Watching scripted tutorials is great, but understanding how developers think is invaluable.</p>
                </div>

                <div className="md:w-1/2 max-w-lg mx-auto">
                    <div className="bg-[#5E54A4] rounded-xl shadow-[0_8px_0_rgba(0,0,0,0.15)] mb-6 py-4 px-10 text-white">
                        <p><strong className='font-bold'>Try it free 7 days</strong> then $20/mo. thereafter</p>
                    </div>

                    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-[0_8px_0_rgba(0,0,0,0.15)] p-6 flex flex-col gap-4">
                        {/* 2. The Loop: We map over the array to generate inputs automatically */}
                        {inputs.map((field) => (
                            <div key={field.id} className="relative w-full">
                                <input
                                    type={field.type || 'text'}
                                    name={field.id}
                                    placeholder={errors[field.id] ? "" : field.placeholder}
                                    value={values[field.id]}
                                    onChange={handleChange}
                                    className={`w-full rounded-lg border py-4 px-4 font-semibold outline-none transition-all ${
                                        errors[field.id] ? 'border-[#FF7A7A] text-[#FF7A7A]' : 'border-[#BDB6D3]/50 text-[#3E3C49]'
                                    }`}
                                />
                                {errors[field.id] && (
                                    <>
                                        <img src={errorIcon} alt="error" className="absolute right-4 top-4 w-6 h-6" />
                                        <p className="text-right text-[11px] text-[#FF7A7A] italic mt-1 font-medium">{errors[field.id]}</p>
                                    </>
                                )}
                            </div>
                        ))}

                        <button className="w-full bg-[#38CC8B] text-white rounded-lg py-4 px-8 uppercase font-bold shadow-[0_4px_0_#2BB463] hover:bg-[#77E2B3] transition-all">
                            Claim your free trial
                        </button>
                        <p className='text-[#B9B6D3] text-[11px] font-medium px-4 text-center'>
                            By clicking the button, you are agreeing to our <span className='text-[#FF7A7A] font-bold cursor-pointer'>Terms and Services</span>
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
}


