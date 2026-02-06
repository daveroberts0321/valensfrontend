<!-- RegistrationForm: User registration form for SAPS website -->
<script lang="ts">
  // RegistrationForm: Handles form data from server actions
  import { enhance } from '$app/forms';
  import type { ActionData } from './$types';

  // Props for server action data
  let { form } = $props<{ form?: ActionData }>();

  // Form state variables (pre-filled from server errors) - using $state() for reactivity
  let fullName = $state(form?.fullName || '');
  let street = $state(form?.street || '');
  let city = $state(form?.city || '');
  let usState = $state(form?.state || '');
  let zipcode = $state(form?.zipcode || '');
  let email = $state(form?.email || '');
  let phone = $state(form?.phone || '');
  let password = $state('');
  let confirmPassword = $state('');
</script>

<style>
  /* RegistrationForm: Center form and style card */
  .registration-container {
    min-height: 60vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--light-color, #f8f9fa);
    padding: 2rem 0;
  }
  .registration-card {
    max-width: 420px;
    width: 100%;
    margin: 0 auto;
    box-shadow: 0 4px 16px rgba(0,0,0,0.08);
    border-radius: 8px;
    border: none;
  }
</style>

<!-- RegistrationForm: Registration page content -->
<div class="registration-container">
  <div class="card registration-card">
    <div class="card-body">
      <h2 class="card-title mb-4 text-center">Register</h2>
      {#if form?.error}
        <div class="alert alert-danger" role="alert">
          {form.error}
        </div>
      {/if}
      <form method="POST" use:enhance novalidate>
        <!-- Full Name -->
        <div class="mb-3">
          <label for="fullName" class="form-label">Full Name</label>
          <input id="fullName" name="fullName" class="form-control" type="text" bind:value={fullName} placeholder="Enter your full name" required />
        </div>
        <!-- Street Address -->
        <div class="mb-3">
          <label for="street" class="form-label">Street Address</label>
          <input id="street" name="street" class="form-control" type="text" bind:value={street} placeholder="Enter your street address" required />
        </div>
        <!-- City -->
        <div class="mb-3">
          <label for="city" class="form-label">City</label>
          <input id="city" name="city" class="form-control" type="text" bind:value={city} placeholder="Enter your city" required />
        </div>
        <!-- State and Zipcode Row -->
        <div class="row">
          <div class="col-md-6 mb-3">
            <label for="state" class="form-label">State</label>
            <select id="state" name="state" class="form-control" bind:value={usState} required>
              <option value="">Select State</option>
              <option value="AL">Alabama</option>
              <option value="AK">Alaska</option>
              <option value="AZ">Arizona</option>
              <option value="AR">Arkansas</option>
              <option value="CA">California</option>
              <option value="CO">Colorado</option>
              <option value="CT">Connecticut</option>
              <option value="DE">Delaware</option>
              <option value="FL">Florida</option>
              <option value="GA">Georgia</option>
              <option value="HI">Hawaii</option>
              <option value="ID">Idaho</option>
              <option value="IL">Illinois</option>
              <option value="IN">Indiana</option>
              <option value="IA">Iowa</option>
              <option value="KS">Kansas</option>
              <option value="KY">Kentucky</option>
              <option value="LA">Louisiana</option>
              <option value="ME">Maine</option>
              <option value="MD">Maryland</option>
              <option value="MA">Massachusetts</option>
              <option value="MI">Michigan</option>
              <option value="MN">Minnesota</option>
              <option value="MS">Mississippi</option>
              <option value="MO">Missouri</option>
              <option value="MT">Montana</option>
              <option value="NE">Nebraska</option>
              <option value="NV">Nevada</option>
              <option value="NH">New Hampshire</option>
              <option value="NJ">New Jersey</option>
              <option value="NM">New Mexico</option>
              <option value="NY">New York</option>
              <option value="NC">North Carolina</option>
              <option value="ND">North Dakota</option>
              <option value="OH">Ohio</option>
              <option value="OK">Oklahoma</option>
              <option value="OR">Oregon</option>
              <option value="PA">Pennsylvania</option>
              <option value="RI">Rhode Island</option>
              <option value="SC">South Carolina</option>
              <option value="SD">South Dakota</option>
              <option value="TN">Tennessee</option>
              <option value="TX">Texas</option>
              <option value="UT">Utah</option>
              <option value="VT">Vermont</option>
              <option value="VA">Virginia</option>
              <option value="WA">Washington</option>
              <option value="WV">West Virginia</option>
              <option value="WI">Wisconsin</option>
              <option value="WY">Wyoming</option>
            </select>
          </div>
          <div class="col-md-6 mb-3">
            <label for="zipcode" class="form-label">Zip Code</label>
            <input id="zipcode" name="zipcode" class="form-control" type="text" bind:value={zipcode} placeholder="Enter zip code" required />
          </div>
        </div>
        <!-- Email -->
        <div class="mb-3">
          <label for="email" class="form-label">Email</label>
          <input id="email" name="email" class="form-control" type="email" bind:value={email} placeholder="Enter your email" required />
        </div>
        <!-- Phone Number -->
        <div class="mb-3">
          <label for="phone" class="form-label">Phone Number</label>
          <input id="phone" name="phone" class="form-control" type="tel" bind:value={phone} placeholder="Enter your phone number" required />
        </div>
        <!-- Password -->
        <div class="mb-3">
          <label for="password" class="form-label">Password</label>
          <input id="password" name="password" class="form-control" type="password" bind:value={password} placeholder="Enter your password (min 8 characters)" required minlength="8" />
          <small class="form-text text-muted">Password must be at least 8 characters long</small>
        </div>
        <!-- Confirm Password -->
        <div class="mb-3">
          <label for="confirmPassword" class="form-label">Confirm Password</label>
          <input id="confirmPassword" name="confirmPassword" class="form-control" type="password" bind:value={confirmPassword} placeholder="Confirm your password" required />
        </div>
        <!-- Submit Button -->
        <button type="submit" class="btn btn-danger w-100">Register</button>
      </form>
    </div>
  </div>
</div>
<!-- End RegistrationForm -->
