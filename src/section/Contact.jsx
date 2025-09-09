import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
	const formRef = useRef();

	const [isLoading, setIsLoading] = useState(false);
	const [form, setForm] = useState({
		name: '',
		email: '',
		message: '',
	});
	//service_aohg0tb
	const handleChange = ({ target: { name, value } }) => {
		setForm({ ...form, [name]: value });
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsLoading(true);

		try {
			await emailjs.send(
				import.meta.env.VITE_EMAILJS_SERVICE_ID,
				import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
				{
					from_name: form.name,
					to_name: 'John Harold',
					from_email: form.email,
					to_email: 'jhdlc12@gmail.com',
					message: form.message,
				},
				import.meta.env.VITE_EMAILJS_PUBLIC_KEY
			);

			setIsLoading(false);
			alert('Your message has been sent');
			setForm({
				name: '',
				email: '',
				message: '',
			});
		} catch (err) {
			console.error(err);
			setIsLoading(false);
			alert('Something went wrong');
		}
	};
	return (
		<section className="c-space my-20">
			<div className="relative min-h-screen flex items-center justify-center flex-col">
				<img
					src="/assets/terminal.png"
					alt="terminal"
					className="absolute inset-0 min-h-screen"
				/>
				<div className="contact-container">
					<h3 className="head-text text-white">Let's talk</h3>
					<p className="text-lg text-white-600 mt-3">
						Whether you're looking to collaborate on a project, have a question,
						or just want to connect, feel free to reach out!
					</p>

					<form
						ref={formRef}
						onSubmit={handleSubmit}
						className=" mt-12 flex flex-col space-y-7"
					>
						<label className="space-y-3">
							<span className="field-label">Full Name</span>
							<input
								type="text"
								name="name"
								value={form.name}
								onChange={handleChange}
								required
								className="field-input"
								placeholder="John Doe"
							/>
						</label>
						<label className="space-y-3">
							<span className="field-label">Email</span>
							<input
								type="text"
								name="email"
								value={form.email}
								onChange={handleChange}
								required
								className="field-input"
								placeholder="johndoe@email.com"
							/>
						</label>
						<label className="space-y-3">
							<span className="field-label">Your Message</span>
							<textarea
								type="text"
								name="message"
								value={form.message}
								onChange={handleChange}
								required
								rows={5}
								className="field-input"
								placeholder="Hi, I'm interested in..."
							/>
						</label>
						<button className="field-btn" type="submit" disabled={isLoading}>
							{isLoading ? 'Sending...' : 'Send Message'}
							<img src="/assets/arrow-up.png" className="field-btn_arrow" />
						</button>
					</form>
				</div>
			</div>
		</section>
	);
};

export default Contact;
