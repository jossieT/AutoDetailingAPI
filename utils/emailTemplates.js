const formatAppointmentDate = (dateValue) => {
    const parsedDate = new Date(dateValue);
    if (Number.isNaN(parsedDate.getTime())) {
        return dateValue;
    }
    return parsedDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'Africa/Addis_Ababa',
    });
};

const bookingConfirmationTemplate = (booking, serviceInfo, bookingEndTime, addOns = []) => {
    const formattedDate = formatAppointmentDate(booking.appointmentDate);

    return `
    <p><strong>Dear ${booking.clientDetails.firstName} ${booking.clientDetails.lastName},</strong></p>
    <p>Thank you for choosing Swift Addis Car Detailing! We’ve received your booking request.</p>

    <h2>Appointment Details</h2>
    <ul>
        <li><strong>Date:</strong> ${formattedDate}</li>
        <li><strong>Time:</strong> ${booking.serviceStartingTime} - ${bookingEndTime}</li>
        <li><strong>Service Package:</strong> ${serviceInfo.map(service => service.name.en).join(', ')}</li>
        ${addOns.length > 0
            ? `<li><strong>Add-On Service:</strong> ${addOns.map(addOn => addOn.optionName.en).join(', ')}</li>`
            : ''
        }
        <li><strong>Location:</strong> Swift Addis Car Detailing Studio</li>
    </ul>

    <p>Thank you for choosing Swift Addis Car Detailing! Your booking will be confirmed after we contact you to finalize the details. If you have any questions or need to update your booking, feel free to reach out to us at the phone numbers listed below.</p>

    <p>We appreciate your trust in us for your car care needs and look forward to welcoming you to our detailing studio once your appointment is confirmed!</p>

    <p>Best regards,</p>
    <p><strong>Swift Addis Car Detailing Team</strong></p>
    <p>📞 <em>0987268123</em></p>
    <p>📞 <em>0995090852</em></p>
    <p>📧 <em>info@swiftaddisdetailing.com</em></p>
`;
};

const staffNotificationTemplate = (booking, staff, serviceInfo, bookingEndTime, addOns = []) => {
    return `
        <h1>New Booking Assigned</h1>
        <p>Dear ${staff.name},</p>
        <p>A new booking has been assigned to you. Below are the details:</p>
        <h2>Client Details</h2>
        <ul>
            <li><strong>Name:</strong> ${booking.clientDetails.firstName} ${booking.clientDetails.lastName}</li>
            <li><strong>Phone:</strong> ${booking.clientDetails.phone}</li>
            <li><strong>Email:</strong> ${booking.clientDetails.email}</li>
        </ul>
        <h2>Appointment Details</h2>
        <ul>
            <li><strong>Date:</strong> ${booking.appointmentDate}</li>
            <li><strong>Time:</strong> ${booking.serviceStartingTime} - ${bookingEndTime}</li>
            <li><strong>Services:</strong> ${serviceInfo.map(service => service.name.en).join(', ')}</li>
            
             ${addOns.length > 0
            ? `<li><strong>Add-On Services:</strong> 
                        <ul>
                            ${addOns.map(addOn => `
                                <li><strong>${addOn.optionName.en}:</strong> ${addOn.description.en || 'No description provided'}</li>
                            `).join('')}
                        </ul>
                       </li>`
            : ''
        }

            </ul>
        <h2>Location Details</h2>
        <ul>
            <li><strong>Address:</strong> ${booking.location.address}</li>
        </ul>
    `;
};

const bookingApprovalTemplate = (booking, serviceInfo, bookingEndTime, addOns = []) => {
    const resolvedEndTime = typeof bookingEndTime === 'string' && bookingEndTime
        ? bookingEndTime
        : booking.bookingEndTime;
    const resolvedAddOns = Array.isArray(bookingEndTime) ? bookingEndTime : addOns;
    const formattedDate = formatAppointmentDate(booking.appointmentDate);
    const timeRange = resolvedEndTime
        ? `${booking.serviceStartingTime} – ${resolvedEndTime}`
        : booking.serviceStartingTime;

    return `
    <p><strong>Dear ${booking.clientDetails.firstName} ${booking.clientDetails.lastName},</strong></p>
    <p>Thank you for choosing Swift Addis Car Detailing! We are pleased to confirm your appointment and look forward to welcoming you to our detailing studio.</p>

    <h3>Appointment Details</h3>
    <ul>
        <li><strong>Date:</strong> ${formattedDate}</li>
        <li><strong>Time:</strong> ${timeRange}</li>
        <li><strong>Service Package:</strong> ${serviceInfo.map(service => service.name.en).join(', ')}</li>
        ${resolvedAddOns.length > 0
            ? `<li><strong>Add-On Services:</strong>
                        <ul>
                            ${resolvedAddOns.map(addOn => `
                                <li><strong>${addOn.optionName.en}:</strong> ${addOn.description.en || 'No description provided'}</li>
                            `).join('')}
                        </ul>
                       </li>`
            : ''
        }
        <li><strong>Location:</strong> Swift Addis Car Detailing Studio</li>
    </ul>

    <h3>Studio Location &amp; Arrival</h3>
    <p>Please bring your vehicle to our detailing studio at your scheduled appointment time. Our professional team will be ready to provide your selected detailing service.</p>
    <p>For our studio address and directions, please visit our official website:</p>
    <p>🌐 <a href="https://swiftaddisdetailing.com" target="_blank">https://swiftaddisdetailing.com</a></p>

    <h3>Important Information</h3>
    <p>If you have any special instructions or need to reschedule or cancel your appointment, please notify us at least 24 hours in advance by contacting us at the phone number provided below.</p>
    <p>Thank you for trusting Swift Addis Car Detailing. We look forward to giving your vehicle the exceptional care and attention it deserves!</p>
    <p><strong>Your next detail is one click away.</strong></p>

    <p>Best regards,<br>
    <strong>Swift Addis Car Detailing Team</strong></p>
    <p>📞 <a href="tel:+251987268123">+251 987 26 81 23</a><br>
    🌐 <a href="https://swiftaddisdetailing.com" target="_blank">swiftaddisdetailing.com</a></p>
`;
};

const bookingCancellationTemplate = (booking, serviceInfo, bookingEndTime, addOns = []) => {
    return `
     <p><strong>Dear ${booking.clientDetails.firstName} ${booking.clientDetails.lastName},</strong></p>
    <p>Thank you for choosing Swift Addis Mobile Car Detailing. Unfortunately, we are unable to accommodate your booking request at this time.</p>
    
    <p>Appointment Details Details:</p>
    <ul>
            <li><strong>Date:</strong> ${booking.appointmentDate}</li>
            <li><strong>Time:</strong> ${booking.serviceStartingTime} - ${booking.bookingEndTime}</li>
            <li><strong>Services:</strong> ${serviceInfo.map(service => service.name.en).join(', ')}</li>
            
             ${addOns.length > 0
            ? `<li><strong>Add-On Services:</strong> 
                        <ul>
                            ${addOns.map(addOn => `
                                <li><strong>${addOn.optionName.en}:</strong> ${addOn.description.en || 'No description provided'}</li>
                            `).join('')}
                        </ul>
                       </li>`
            : ''
        }
    </ul>

    <p>We sincerely apologize for any inconvenience this may cause. Please feel free to contact us at our phone numbers specified below to reschedule or to discuss alternative options that may work better for you.</p>
    
    <p><strong>We value your trust and look forward to serving you in the future.</strong></p>
    
    <p>Best regards,</p>
    <p><strong>Swift Addis Mobile Car Detailing Team</strong></p>
    <p>📞 <em>0987268123</em></p>
    <p>📞 <em>0995090852</em></p>
    
    <p>📧 <em>info@swiftaddisdetailing.com</em></p>
`;
}

const bookingCompletedTemplate = (booking, serviceInfo) => {

    return `
    <p><strong>Dear ${booking.clientDetails.firstName} ${booking.clientDetails.lastName},</strong></p>
    <p>Thank you for allowing Swift Addis Mobile Car Detailing to care for your vehicle!
     We hope you are delighted with the results of our ${serviceInfo.map(service => service.name.en).join(', ')}. 
     It was our pleasure to serve you, and we appreciate the trust you placed in us.</p>
    
    <p>We’re constantly striving to improve and grow, and your feedback would mean the world to us. Kindly take a moment to rate our services on Google Maps using the link below:</p><br>
    
    <a href="https://maps.app.goo.gl/a3BhtZgohKKMYkWf7?g_st=com.google.maps.preview.copy" target="_blank">Rate Us on Google Maps</a><br><br>
    
    <p>If you have any additional feedback or questions, don’t hesitate to reach out. We look forward to serving you again in the future!</p>
    <p><strong>Swift Addis Mobile Car Detailing Team</strong></p>
    <p>Best regards,</p>
    <p>Thank you once again for choosing Swift Addis Mobile Car Detailing.</p>
    <p>📞 <em>0987268123</em></p>
    <p>📞 <em>0995090852</em></p>
    <p>Website: <em>http://www.swiftaddisdetailing.com</em></p>
`;
}

module.exports = {
    bookingConfirmationTemplate,
    staffNotificationTemplate,
    bookingApprovalTemplate,
    bookingCancellationTemplate,
    bookingCompletedTemplate
};