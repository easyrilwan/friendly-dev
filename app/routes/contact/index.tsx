import { useNavigate } from "react-router";

import { useForm, ValidationError } from "@formspree/react";

export default function ContactPage() {
  const [state, handleSubmit] = useForm("mrpkearo");

  const navigate = useNavigate();

  if (state.succeeded) {
    return (
      <div className="mx-auto mt-12 max-w-3xl space-y-8 rounded-lg bg-gray-900 px-6 py-8 text-center text-white">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Message Sent!</h2>

          <p className="text-gray-300">
            Thanks for contacting me. I'll get back to you soon.
          </p>
        </div>

        <button
          onClick={() => navigate(-1)}
          className="inline-block cursor-pointer rounded-lg bg-blue-600 px-6 py-2 text-white transition hover:bg-blue-700"
        >
          ← Back to Contact Page
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-12 max-w-3xl rounded-lg bg-gray-900 px-6 py-8">
      <h2 className="mb-8 text-center text-3xl font-bold text-white">
        📫 Contact Me
      </h2>

      <form
        onSubmit={handleSubmit}
        // action="https://formspree.io/f/mrpkearo"
        // method="post"
        className="space-y-6"
      >
        {/* Full Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-300"
          >
            Full Name
          </label>

          <input
            type="text"
            id="name"
            name="name"
            required
            className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-gray-100"
          />

          <ValidationError prefix="Name" field="name" errors={state.errors} />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-300"
          >
            Email
          </label>

          <input
            type="email"
            id="email"
            name="email"
            required
            className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-gray-100"
          />

          <ValidationError prefix="Email" field="email" errors={state.errors} />
        </div>

        {/* Subject */}
        <div>
          <label
            htmlFor="subject"
            className="block text-sm font-medium text-gray-300"
          >
            Subject
          </label>

          <input
            type="text"
            id="subject"
            name="subject"
            required
            className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-gray-100"
          />

          <ValidationError
            prefix="Subject"
            field="subject"
            errors={state.errors}
          />
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-gray-300"
          >
            Message
          </label>

          <textarea
            id="message"
            name="message"
            required
            className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-gray-100"
          ></textarea>

          <ValidationError
            prefix="Message"
            field="message"
            errors={state.errors}
          />
        </div>

        <button
          type="submit"
          disabled={state.submitting}
          className="w-full cursor-pointer rounded-lg bg-blue-600 py-2 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {state.submitting ? "Sending..." : "Send Message"}
        </button>

        {/* Submission Error */}
        {state.errors && (
          <p className="text-sm text-red-400">
            Unable to send your message. Please check the form and try again.
          </p>
        )}
      </form>
    </div>
  );
}

// export async function action({ request }: Route.ActionArgs) {
//   const formData = await request.formData();

//   const name = formData.get("name") as string;
//   const email = formData.get("email") as string;
//   const subject = formData.get("subject") as string;
//   const message = formData.get("message") as string;

//   const errors: Record<string, string> = {};

//   if (!name) errors.name = "Name is required";
//   if (!email) {
//     errors.email = "Email is required";
//   } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//     errors.email = "Invalid email format";
//   }
//   if (!subject) errors.subject = "Subject is required";
//   if (!message) errors.message = "Message is required";

//   if (Object.keys(errors).length > 0) {
//     return { errors };
//   }

//   const data = { name, email, subject, message };

//   return { message: "Form Submitted Successfully", data };
// }

// export default function ContactPage({ actionData }: Route.ComponentProps) {
//   const errors = actionData?.errors || {};

//   return (
//     <div className="mx-auto mt-12 max-w-3xl rounded-lg bg-gray-900 px-6 py-8">
//       <h2 className="mb-8 text-center text-3xl font-bold text-white">
//         📫 Contact Me
//       </h2>

//       {actionData?.message ? (
//         <p className="mb-6 rounded-lg border border-green-500 bg-green-700 p-4 text-center shadow-md">
//           {actionData.message}
//         </p>
//       ) : null}

//       <Form method="post" className="space-y-6">
//         {/* Full Name */}
//         <div>
//           <label
//             htmlFor="name"
//             className="block text-sm font-medium text-gray-300"
//           >
//             Full Name
//           </label>

//           <input
//             type="text"
//             id="name"
//             name="name"
//             className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-gray-100"
//           />

//           {errors.name && (
//             <p className="mt-1 text-sm text-red-400">{errors.name}</p>
//           )}
//         </div>

//         {/* Label */}
//         <div>
//           <label
//             htmlFor="email"
//             className="block text-sm font-medium text-gray-300"
//           >
//             Email
//           </label>

//           <input
//             type="text"
//             id="email"
//             name="email"
//             className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-gray-100"
//           />

//           {errors.email && (
//             <p className="mt-1 text-sm text-red-400">{errors.email}</p>
//           )}
//         </div>

//         {/* Subject */}
//         <div>
//           <label
//             htmlFor="subject"
//             className="block text-sm font-medium text-gray-300"
//           >
//             Subject
//           </label>

//           <input
//             type="text"
//             id="subject"
//             name="subject"
//             className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-gray-100"
//           />

//           {errors.subject && (
//             <p className="mt-1 text-sm text-red-400">{errors.subject}</p>
//           )}
//         </div>

//         {/* Message */}
//         <div>
//           <label
//             htmlFor="message"
//             className="block text-sm font-medium text-gray-300"
//           >
//             Message
//           </label>

//           <textarea
//             id="message"
//             name="message"
//             className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-gray-100"
//           ></textarea>

//           {errors.message && (
//             <p className="mt-1 text-sm text-red-400">{errors.message}</p>
//           )}
//         </div>

//         <button className="w-full cursor-pointer rounded-lg bg-blue-600 py-2 text-white transition hover:bg-blue-700">
//           Submit
//         </button>
//       </Form>
//     </div>
//   );
// }
