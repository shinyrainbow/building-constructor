"use server"

export async function submitContactForm(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const phone = formData.get("phone") as string
  const message = formData.get("message") as string

  // Validate inputs
  if (!name || !email || !message) {
    return { success: false, error: "Please fill in all required fields." }
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { success: false, error: "Please enter a valid email address." }
  }

  try {
    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    console.log("[v0] Contact form submitted:", { name, email, phone, message })

    return { success: true, message: "Thank you! We'll get back to you within 24 hours." }
  } catch (error) {
    console.error("Error submitting form:", error)
    return { success: false, error: "Something went wrong. Please try again or call us directly." }
  }
}
