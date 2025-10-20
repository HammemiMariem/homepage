// Custom middleware to check if the current time is within working hours
const checkWorkingHours = (req, res, next) => {
    // Get the current date and time
    const date = new Date();
    const dayOfWeek = date.getDay(); // Sunday is 0, Monday is 1, ..., Saturday is 6
    const hour = date.getHours();    // 0 to 23

    // Working hours: Monday (1) to Friday (5), 9 AM (9) to 5 PM (17)
    const isWorkingDay = dayOfWeek >= 1 && dayOfWeek <= 5;
    const isWorkingHour = hour >= 9 && hour < 17;

    if (isWorkingDay && isWorkingHour) {
        // If within working hours, proceed to the next handler/route
        next();
    } else {
        // If outside working hours, send a closed message page
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Closed</title>
                <link rel="stylesheet" href="/styles.css">
            </head>
            <body class="closed-page">
                <div class="container">
                    <h1>&#128336; Sorry, we are closed.</h1>
                    <p>Our web application is only available during working hours:</p>
                    <p>Monday to Friday, from 9:00 AM to 5:00 PM.</p>
                </div>
            </body>
            </html>
        `);
    }
};

module.exports = checkWorkingHours;
