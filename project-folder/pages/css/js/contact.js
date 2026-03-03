import { showToast } from '../components/toast.js';
import { validateEmail, validateRequired } from '../utils/validation.js';

function initContactPage() {
    setupContactForm();
}

function setupContactForm() {
    const form = document.getElementById('contactForm');

    form?.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = {
            name: form.name.value.trim(),
            email: form.email.value.trim(),
            phone: form.phone.value.trim(),
            subject: form.subject.value,
            message: form.message.value.trim()
        };

        if (!validateContactForm(formData)) return;

        await submitContactForm(formData);
    });
}

function validateContactForm(data) {
    if (!validateRequired(data.name, 'Name')) return false;
    if (!validateEmail(data.email)) return false;
    if (!validateRequired(data.message, 'Message')) return false;
    return true;
}

async function submitContactForm(data) {
    try {
        const { error } = await window.supabase
            .from('contacts')
            .insert({
                name: data.name,
                email: data.email,
                phone: data.phone,
                subject: data.subject,
                message: data.message,
                status: 'new'
            });

        if (error) throw error;

        showToast('Message sent successfully! We will respond soon.', 'success');
        document.getElementById('contactForm').reset();

    } catch (error) {
        console.error(error);
        showToast('Failed to send message. Please try again.', 'error');
    }
}

document.addEventListener('DOMContentLoaded', initContactPage);
