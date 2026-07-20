const sendSMS = async (phone, sms) => {
    try {
        const res = await fetch('https://textbelt.com/text', {
            method: 'post',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                phone: phone,
                message: sms,
                key: 'textbelt',
            }),
        });

        const data = await res.json();

        console.log('SMS', data);
    } catch(err){
        console.log(err);
    }
};

module.exports = sendSMS;