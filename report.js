require('dotenv').config(); 
console.log(process.env.secretkey);   // MUST লাগবে

const newman = require('newman');

newman.run({
    collection: `https://api.postman.com/collections/38568115-aa06db1f-0ab3-45ec-b5ec-346f6a020bc1?access_key=${process.env.secretkey}`,

    reporters: ['htmlextra'],
    iterationCount: 1,

    reporter: {
        htmlextra: {
            export: './Reports/report.html',
        }
    }

}, function (err) {
    if (err) { throw err; }
    console.log('Collection run complete');
});