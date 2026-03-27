export const handleWhatsAppRedirect = (subject) => {
    const phone = '916300810337'; // Correct formatting: just country code + number
    let message = '';

    if (subject === 'Free Consultation') {
        message = 'Hello! I am interested in a free consultation for Study Abroad with Ayush EduVibe.';
    } else if (subject.startsWith('Eligibility:')) {
        message = `Hello! I would like to check my eligibility for studying in ${subject.split(':')[1].trim()}.`;
    } else if (subject.startsWith('IELTS Promo')) {
        message = 'Hello! I want to claim the Free IELTS Benefit worth ₹18,000.';
    } else if (subject.startsWith('I want to buy the')) {
        message = `Hello! ${subject}`;
    } else if (subject.startsWith('I want to inquire about accommodation:')) {
        message = `Hello! ${subject}`;
    } else {
        message = `Hello! I have an inquiry regarding: ${subject}`;
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
};
