// ─── VALIDATION ─────────────────────────────────────────────

function validatePseudo() {
    const val = document.getElementById('pseudo').value.trim();
    const input = document.getElementById('pseudo');
    const msg = document.getElementById('pseudoMsg');

    if (val.length === 0) {
        setNeutral(input, msg, '');
        return false;
    } else if (val.length < 6) {
        setError(input, msg, 'Le pseudo doit contenir au moins 6 caractères.');
        return false;
    } else {
        setSuccess(input, msg, 'Pseudo valide !');
        return true;
    }
}

function validateEmail() {
    const val = document.getElementById('email').value.trim();
    const input = document.getElementById('email');
    const msg = document.getElementById('emailMsg');
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (val.length === 0) {
        setNeutral(input, msg, '');
        return false;
    } else if (!regex.test(val)) {
        setError(input, msg, 'Adresse email invalide.');
        return false;
    } else {
        setSuccess(input, msg, 'Email valide !');
        return true;
    }
}

function validateFeedback() {
    const val = document.getElementById('feedback').value.trim();
    const input = document.getElementById('feedback');
    const msg = document.getElementById('feedbackMsg');

    if (val.length === 0) {
        setNeutral(input, msg, '');
        return false;
    } else if (val.length < 20) {
        setError(input, msg, 'Votre feedback doit contenir au moins 20 caractères.');
        return false;
    } else {
        setSuccess(input, msg, val.length + ' caractères — merci pour ce retour détaillé !');
        return true;
    }
}

// ─── HELPERS ────────────────────────────────────────────────

function setError(input, msg, text) {
    input.className = 'input-error';
    msg.textContent = text;
    msg.className = 'field-msg error';
}

function setSuccess(input, msg, text) {
    input.className = 'input-success';
    msg.textContent = text;
    msg.className = 'field-msg success';
}

function setNeutral(input, msg, text) {
    input.className = '';
    msg.textContent = text;
    msg.className = 'field-msg';
}

// ─── LISTENERS TEMPS RÉEL ───────────────────────────────────

document.getElementById('pseudo').addEventListener('input', validatePseudo);
document.getElementById('email').addEventListener('input', validateEmail);
document.getElementById('feedback').addEventListener('input', validateFeedback);

// ─── SOUMISSION ─────────────────────────────────────────────

document.getElementById('feedbackForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const ok1 = validatePseudo();
    const ok2 = validateEmail();
    const ok3 = validateFeedback();

    const formMsg = document.getElementById('formMsg');
    formMsg.style.display = 'block';

    if (ok1 && ok2 && ok3) {
        formMsg.textContent = ' Merci pour votre feedback ! Nous le lirons avec attention.';
        formMsg.className = 'form-msg form-success';
        // Réinitialise le formulaire après succès
        document.getElementById('feedbackForm').reset();
        document.getElementById('pseudo').className = '';
        document.getElementById('email').className = '';
        document.getElementById('feedback').className = '';
        document.getElementById('pseudoMsg').textContent = '';
        document.getElementById('emailMsg').textContent = '';
        document.getElementById('feedbackMsg').textContent = '';
    } else {
        formMsg.textContent = ' Veuillez corriger les erreurs avant d\'envoyer.';
        formMsg.className = 'form-msg form-error';
    }

    formMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
});