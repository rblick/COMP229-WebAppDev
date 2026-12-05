function uniqueSuffix() {
  return `${Date.now()}-${Cypress._.random(100000, 999999)}`;
}

function testAccount() {
  return {
    firstname: "Cypress",
    lastname: "Test",
    email: `cypress-${uniqueSuffix()}@example.com`,
    password: "Cypress-Demo-Password-84",
  };
}

function registerAccount(account) {
  cy.request("POST", "/api/users", account).its("status").should("eq", 201);
}

function signIn(account) {
  cy.intercept({ method: "POST", pathname: "/api/auth/signin" }).as("signIn");
  cy.visit("/signin");
  cy.get('input[name="email"]').type(account.email);
  cy.get('input[name="password"]').type(account.password, { log: false });
  cy.contains("button", /^Sign in$/).click();
  cy.wait("@signIn").its("response.statusCode").should("eq", 200);
  cy.location("pathname").should("eq", "/admin");
}

function addProject(title) {
  cy.intercept({ method: "POST", pathname: "/api/projects" }).as("addProject");
  cy.visit("/admin/projects");
  cy.get("#project-title").type(title);
  cy.get("#project-description").type("A project created by the Cypress test.");
  cy.contains("button", /^Add Project$/).should("be.enabled").click();
  cy.wait("@addProject").its("response.statusCode").should("eq", 201);
  cy.contains("h2", title).should("have.text", title);
}

describe("Portfolio Assignment 4", () => {
  it("signs up a new user", () => {
    const account = testAccount();

    cy.intercept({ method: "POST", pathname: "/api/users" }).as("signUp");
    cy.visit("/signup");
    cy.get('input[name="firstname"]').type(account.firstname);
    cy.get('input[name="lastname"]').type(account.lastname);
    cy.get('input[name="email"]').type(account.email);
    cy.get('input[name="password"]').type(account.password, { log: false });
    cy.contains("button", /^Sign up$/).click();

    cy.wait("@signUp").its("response.statusCode").should("eq", 201);
    cy.location("pathname").should("eq", "/signin");
  });

  it("signs in and opens the Admin Dashboard", () => {
    const account = testAccount();
    registerAccount(account);
    signIn(account);

    cy.contains("h1", "Admin Dashboard").should("be.visible");
  });

  it("adds one project", () => {
    const account = testAccount();
    const title = `Cypress project ${uniqueSuffix()}`;
    registerAccount(account);
    signIn(account);
    addProject(title);

    cy.reload();
    cy.contains("h2", title).should("have.text", title);
  });

  it("edits one project", () => {
    const account = testAccount();
    const title = `Cypress project ${uniqueSuffix()}`;
    const updatedTitle = `Updated ${title}`;
    registerAccount(account);
    signIn(account);
    addProject(title);

    cy.intercept({ method: "PUT", pathname: /^\/api\/projects\/[^/]+$/ }).as("editProject");
    cy.contains("h2", title).closest("section").contains("button", /^Edit$/).click();
    cy.get("#project-title").clear().type(updatedTitle);
    cy.contains("button", /^Save Changes$/).click();

    cy.wait("@editProject").its("response.statusCode").should("eq", 200);
    cy.reload();
    cy.contains("h2", updatedTitle).should("have.text", updatedTitle);
  });

  it("signs out and blocks access to a protected route", () => {
    const account = testAccount();
    registerAccount(account);
    signIn(account);

    cy.get("nav").contains("button", /^Sign out$/).click();
    cy.location("pathname").should("eq", "/signin");
    cy.get("nav").contains("a", "Admin Dashboard").should("not.exist");
    cy.visit("/admin/projects");
    cy.location("pathname").should("eq", "/signin");
  });
});
