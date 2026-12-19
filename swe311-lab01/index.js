// SPDX-License-Identifier: Apache-2.0

const express = require("express");

const app = express();

app.get("/", (_request, response) => {
  response.send("SWE311 Lab 1.1 - License Compliance Audit");
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`SWE311 lab server listening on port ${port}`);
  });
}

module.exports = app;
