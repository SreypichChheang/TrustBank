<template>
  <div>
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg bg-white shadow-sm py-3">
      <div class="container">

        <a class="navbar-brand fw-bold">
          TrustBank
        </a>

        <!-- Menu -->
        <ul class="navbar-nav mx-auto">

          <li class="nav-item">
            <router-link class="nav-link" to="/personal">
              Personal
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link" to="/business">
              Business
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link" to="/loans">
              Loans
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link" to="/investments">
              Investments
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link" to="/about">
              About Us
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link" to="/help">
              Help
            </router-link>
          </li>

        </ul>

        <!-- Auth Buttons -->
        <div>
          <router-link to="/login" class="btn btn-outline-secondary me-2">
            Log In
          </router-link>

          <router-link to="/register" class="btn btn-primary">
            Open Account
          </router-link>
        </div>

      </div>
    </nav>

    <!-- Hero Section -->
    <section class="container py-5">
      <div class="row align-items-center">

        <!-- Text -->
        <div class="col-lg-5">

          <span class="badge bg-primary mb-3">
            NEW Digital Banking
          </span>

          <h1 class="display-2 fw-bold">
            Banking That Works For You
          </h1>

          <p class="lead text-muted">
            Secure. Simple. Smart. Experience the future of banking with TrustBank.
          </p>

          <div class="mt-4">

            <router-link to="/login" class="btn btn-primary btn-lg me-3">
              Open Account
            </router-link>

            <button class="btn btn-outline-secondary btn-lg">
              Explore Solutions
            </button>

          </div>

        </div>

        <!-- Image -->
        <div class="col-lg-7">

          <div class="position-relative">

            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
              class="img-fluid rounded-4 shadow"
            />

            <!-- Floating Card -->
            <div
              class="card shadow position-absolute"
              style="width: 280px; top: 50px; right: 20px"
            >

              <div class="card-body">

                <h5>Welcome to TrustBank</h5>

                <hr />

                <p>Total Balance</p>

                <h3>$24,780.50</h3>

                <!-- ✅ FIXED BUTTON -->
                <router-link
                  to="/dashboard"
                  class="btn btn-primary w-100 mt-3"
                >
                  View Dashboard
                </router-link>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>

  </div>
</template>