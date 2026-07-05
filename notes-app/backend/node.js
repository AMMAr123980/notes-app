dns.resolve4(hostname, (err, addresses) => {
    console.log(err);
    console.log(addresses);
});
