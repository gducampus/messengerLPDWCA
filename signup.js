import { supabase } from './supabase.js'

const form = document.getElementById('signup-form')
const submitBtn = document.getElementById('submit-btn')
const feedback = document.getElementById('feedback')

function showFeedback(type, message) {
  feedback.className = `feedback ${type}`
  feedback.textContent = message
}

form.addEventListener('submit', async (e) => {
  e.preventDefault()

  const prenom = form.prenom.value.trim()
  const email = form.email.value.trim()

  if (!prenom) {
    showFeedback('error', "Merci d'entrer ton prénom.")
    form.prenom.focus()
    return
  }

  if (!email) {
    showFeedback('error', "Merci d'entrer ton adresse e-mail.")
    form.email.focus()
    return
  }

  submitBtn.disabled = true
  submitBtn.textContent = 'Envoi en cours…'
  feedback.className = 'feedback'

  const { data, error } = await supabase
    .from('utilisateurs')
    .insert({ email, prenom })
    .select()
    .single()

  if (error) {
    const message = error.code === '23505'
      ? 'Cette adresse e-mail est déjà utilisée.'
      : error.message
    showFeedback('error', message)
    submitBtn.disabled = false
    submitBtn.textContent = "S'inscrire"
    return
  }

  localStorage.setItem('user', JSON.stringify({ id: data.id, prenom: data.prenom, email: data.email }))
  window.location.href = 'index.html'
})
