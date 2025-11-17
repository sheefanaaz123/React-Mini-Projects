const SUBMIT_URL =
  'https://questions.greatfrontend.com/api/questions/contact-form';

async function submitForm(event) {
  event.preventDefault();
  const form = event.target;

  try {
    if (form.action !== SUBMIT_URL) {
      alert('Incorrect form action value');
      return;
    }

    if (form.method.toLowerCase() !== 'post') {
      alert('Incorrect form method value');
      return;
    }

    const formData = new FormData(form);
    const response = await fetch(SUBMIT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message'),
      }),
    });

    const text = await response.text();
    alert(text);
  } catch (_) {
    alert('Error submitting form!');
  }
}
export default function ContactForm() {
  return (
    <form
      onSubmit={submitForm}
      method="POST"
      action="https://questions.greatfrontend.com/api/questions/contact-form"
    >
      <div>
        <label htmlFor="name">Name:</label>
        <br />
        <input id="name" name="name" type="text" required />
      </div>

      <div>
        <label htmlFor="email">Email:</label>
        <br />
        <input id="email" name="email" type="email" required />
      </div>

      <div>
        <label htmlFor="message">Message:</label>
        <br />
        <textarea id="message" name="message" rows="4" required></textarea>
      </div>

      <button type="submit">Send</button>
    </form>
  );
}
