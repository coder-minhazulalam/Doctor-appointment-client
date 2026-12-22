import { test, expect } from '@playwright/test';

function makeToken(role: string, email = 'user@example.com') {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({ id: '66d000000000000000000001', email, role })).toString('base64url');
  return `${header}.${payload}.mockSignature`;
}

test.describe('Public Pages', () => {
  test('Home page loads with banner and sections', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/MediCare Connect/i);
    await expect(page.getByRole('heading', { name: /Your Health/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Find a Doctor/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Browse by Specialization/i })).toBeVisible();
  });

  test('Find Doctors page loads with search and filters', async ({ page }) => {
    await page.goto('/find-doctors');
    await expect(page.getByRole('heading', { name: 'Find Doctors' })).toBeVisible();
    await expect(page.getByPlaceholder(/Search by name/i)).toBeVisible();
  });

  test('About page loads', async ({ page }) => {
    await page.goto('/about');
    await expect(page.getByRole('heading', { name: /About MediCare Connect/i })).toBeVisible();
    await expect(page.getByText('Our Mission')).toBeVisible();
  });

  test('Contact page loads with contact form', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.getByRole('heading', { name: 'Contact Us' })).toBeVisible();
    await expect(page.getByRole('button', { name: /Send Message/i })).toBeVisible();
  });

  test('Login page loads', async ({ page }) => {
    await page.goto('/auth/login');
    await expect(page.getByRole('heading', { name: 'Welcome Back' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
  });

  test('Register page loads', async ({ page }) => {
    await page.goto('/auth/register');
    await expect(page.getByRole('heading', { name: 'Create Account' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Create Account' })).toBeVisible();
  });
});

test.describe('Middleware Route Protection', () => {
  test('Unauthenticated user is redirected to login when accessing dashboard', async ({ page }) => {
    await page.goto('/dashboard/patient');
    await expect(page).toHaveURL(/\/auth\/login/);
  });
});

test.describe('Patient Dashboard Pages', () => {
  test.beforeEach(async ({ context }) => {
    await context.addCookies([
      { name: 'token', value: makeToken('patient'), domain: 'localhost', path: '/' },
    ]);
  });

  test('Patient Overview loads', async ({ page }) => {
    await page.goto('/dashboard/patient');
    await expect(page.getByText(/Total Appointments/i).first()).toBeVisible();
  });

  test('Patient Appointments page loads', async ({ page }) => {
    await page.goto('/dashboard/patient/appointments');
    await expect(page.getByRole('heading', { name: 'My Appointments' })).toBeVisible();
  });

  test('Patient Payments page loads', async ({ page }) => {
    await page.goto('/dashboard/patient/payments');
    await expect(page.getByRole('heading', { name: 'Payment History' })).toBeVisible();
  });

  test('Patient Reviews page loads', async ({ page }) => {
    await page.goto('/dashboard/patient/reviews');
    await expect(page.getByRole('heading', { name: 'My Reviews' })).toBeVisible();
  });
});

test.describe('Doctor Dashboard Pages', () => {
  test.beforeEach(async ({ context }) => {
    await context.addCookies([
      { name: 'token', value: makeToken('doctor'), domain: 'localhost', path: '/' },
    ]);
  });

  test('Doctor Overview loads', async ({ page }) => {
    await page.goto('/dashboard/doctor');
    await expect(page.getByRole('heading', { name: 'Doctor Dashboard' })).toBeVisible();
  });

  test('Doctor Appointments page loads', async ({ page }) => {
    await page.goto('/dashboard/doctor/appointments');
    await expect(page.getByRole('heading', { name: 'Patient Appointments' })).toBeVisible();
  });

  test('Doctor Prescriptions page loads', async ({ page }) => {
    await page.goto('/dashboard/doctor/prescriptions');
    await expect(page.getByRole('heading', { name: 'Prescriptions' })).toBeVisible();
  });

  test('Doctor Schedule page loads', async ({ page }) => {
    await page.goto('/dashboard/doctor/schedule');
    await expect(page.getByRole('heading', { name: 'Manage Schedule' })).toBeVisible();
  });

  test('Doctor Profile page loads', async ({ page }) => {
    await page.goto('/dashboard/doctor/profile');
    await expect(page.getByRole('heading', { name: 'Doctor Profile' })).toBeVisible();
  });
});

test.describe('Admin Dashboard Pages', () => {
  test.beforeEach(async ({ context }) => {
    await context.addCookies([
      { name: 'token', value: makeToken('admin'), domain: 'localhost', path: '/' },
    ]);
  });

  test('Admin Overview loads', async ({ page }) => {
    await page.goto('/dashboard/admin');
    await expect(page.getByRole('heading', { name: 'Admin Dashboard' })).toBeVisible();
  });

  test('Admin Users page loads', async ({ page }) => {
    await page.goto('/dashboard/admin/users');
    await expect(page.getByRole('heading', { name: 'User Management' })).toBeVisible();
  });

  test('Admin Doctors page loads', async ({ page }) => {
    await page.goto('/dashboard/admin/doctors');
    await expect(page.getByRole('heading', { name: 'Doctor Management' })).toBeVisible();
  });

  test('Admin Appointments page loads', async ({ page }) => {
    await page.goto('/dashboard/admin/appointments');
    await expect(page.getByRole('heading', { name: 'All Appointments' })).toBeVisible();
  });

  test('Admin Payments page loads', async ({ page }) => {
    await page.goto('/dashboard/admin/payments');
    await expect(page.getByRole('heading', { name: 'Payment Records' })).toBeVisible();
  });

  test('Admin Analytics page loads', async ({ page }) => {
    await page.goto('/dashboard/admin/analytics');
    await expect(page.getByRole('heading', { name: 'Analytics' })).toBeVisible();
  });
});
