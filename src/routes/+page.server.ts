import { env } from '$env/dynamic/private';
import AdminEmail from '$lib/components/home/sections/contact/admin-email.svelte';
import UserEmail from '$lib/components/home/sections/contact/user-email.svelte';
import { contactFormSchema } from '$lib/util/contact-form-schema.js';
import sendgrid from '@sendgrid/mail';
import { fail } from '@sveltejs/kit';
import { htmlRender } from '@sveltelaunch/svelte-5-email';
import type { SuperValidated } from 'sveltekit-superforms';
import { zod } from 'sveltekit-superforms/adapters';
import { superValidate } from 'sveltekit-superforms/server';

const sendgridApiKey = env.SENDGRID_API_KEY;
if (sendgridApiKey && sendgridApiKey.startsWith('SG.')) {
	sendgrid.setApiKey(sendgridApiKey);
}

async function sendAdminEmail(form: SuperValidated<any>) {
	const emailTemplate = htmlRender({
		template: AdminEmail,
		options: {},
		props: form.data
	});
	const options: sendgrid.MailDataRequired = {
		from: {
			name: 'Personal Website Contact Form',
			email: 'harirmahmoud88@gmail.com'
		},
		to: 'harirmahmoud88@gmail.com',
		subject: 'New Contact Form Submission',
		html: emailTemplate
	};
	await sendgrid.send(options);
}

async function sendUserEmail(form: SuperValidated<any>) {
	const emailTemplate = htmlRender({
		template: UserEmail,
		options: {},
		props: {
			name: form.data.name
		}
	});
	const options: sendgrid.MailDataRequired = {
		from: {
			name: 'Harir Mahmoud',
			email: 'harirmahmoud88@gmail.com'
		},
		to: form.data.email,
		subject: 'Thank you for reaching out!',
		html: emailTemplate
	};
	await sendgrid.send(options);
}

async function validateReCaptcha(token: string) {
	const recaptchaSecret = env.RECAPTCHA_SECRET_KEY;
	if (!recaptchaSecret) {
		return false;
	}
	const result = await fetch(
		`https://www.google.com/recaptcha/api/siteverify?secret=${recaptchaSecret}&response=${token}`,
		{
			method: 'POST'
		}
	);
	const data = await result.json();
	return data.success && data.score > 0.5;
}

export async function load() {
	const form = await superValidate(zod(contactFormSchema));
	return { form };
}

export const actions = {
	default: async ({ request }: { request: Request }) => {
		try {
			const form = await superValidate(request, zod(contactFormSchema));
			if (!form.valid) {
				return fail(400, { form });
			}
			const isReCaptchaValid = await validateReCaptcha(form.data.token);
			if (!isReCaptchaValid) {
				return fail(401, { message: 'reCaptcha failed' });
			}
			await sendAdminEmail(form);
			//No await, cause we don't want to block the user if the user email fails
			void sendUserEmail(form).catch((error) => console.error('Failed to send user email:', error));
			return { form };
		} catch (error) {
			console.error(error);
			return fail(500, { message: error });
		}
	}
};
