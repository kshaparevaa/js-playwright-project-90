class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.submitButton = page.getByRole('button', { name: 'Sign in' });
    this.profileButton = page.getByRole('button', { name: 'Profile'});
    this.logoutButton = page.getByTestId('PowerSettingsNewIcon');
    this.tasksMenuLink = page.getByRole('menuitem', { name: 'Tasks' });
  }

  async login(username, password) {
    await this.usernameInput.waitFor({ state: 'visible' });
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async logout() {
    await this.profileButton.click();
    await this.logoutButton.click();
  }
}

export { LoginPage };