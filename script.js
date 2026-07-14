/**
* 1. Mobile Menu Viewport Drawer Toggle 
*/
function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('active');
}

/**
 * 2. Intersection Entry Engine / Scroll Reveal Monitor
 */
window.addEventListener('scroll', revealElements);

function revealElements() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const entryThreshold = 130;

        if (elementTop < windowHeight - entryThreshold) {
            element.classList.add('active');
        }
    });
}

/**
 * 3. Dynamic Analytics Dashboard Value Accelerator Loop
 */
const counters = document.querySelectorAll('.counter');
const accelerationVelocity = 180;

const startCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const currentCount = +counter.innerText;
            const stepValue = target / accelerationVelocity;

            if (currentCount < target) {
                counter.innerText = Math.ceil(currentCount + stepValue);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target + "+";
            }
        };
        updateCount();
    });
};

/**
 * 4. Fullscale Certificate Modal Window Controllers
 */
function openCertModal(imgSrc, title, organization, year) {
    const modal = document.getElementById('certificateModal');
    const modalImg = document.getElementById('modalTargetImg');
    const caption = document.getElementById('modalCaptionBox');

    modal.style.display = "flex";
    modalImg.src = imgSrc;
    caption.innerHTML = `<strong>${title}</strong><br><span style="font-size:0.9rem; color:#9CA3AF;">${organization} (${year})</span>`;
}

function closeCertModal() {
    document.getElementById('certificateModal').style.display = "none";
}

/**
 * 5. Contact Form Native Mail Delivery Protocol
 */
document.getElementById('portfolioContactForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('senderName').value;
    const subject = document.getElementById('msgSubject').value;
    const message = document.getElementById('senderMessage').value;

    const targetRecipient = "ambmathematician@gmail.com";
    const structuredBody = `Hello Prof. Abdul Majeed,\n\nMy name is ${name}.\n\nMessage Inquiries:\n${message}`;

    const mailtoRoute = `mailto:${targetRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(structuredBody)}`;

    // Invoke user mail delivery interface pipeline loop safely
    window.location.href = mailtoRoute;
});

// Bootstrap Runtime Engine Hooks
revealElements();
setTimeout(startCounters, 400);