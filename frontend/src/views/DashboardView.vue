<script setup>
import { ref } from 'vue'

const balance = ref(24780.50)
const income = ref(8560.20)
const expenses = ref(3240.80)

const accounts = ref([
  {
    id: 1,
    name: 'Checking Account',
    number: '4532',
    balance: 8430.20
  },
  {
    id: 2,
    name: 'Savings Account',
    number: '8910',
    balance: 12350.30
  },
  {
    id: 3,
    name: 'Credit Card',
    number: '5623',
    balance: -2120.75
  },
  {
    id: 4,
    name: 'Business Account',
    number: '2356',
    balance: 18950.40
  }
])

const transactions = ref([
  {
    id: 1,
    name: 'Amazon Shopping',
    amount: -89.99,
    date: 'Jun 1, 2025'
  },
  {
    id: 2,
    name: 'Salary Deposit',
    amount: 3250,
    date: 'May 31, 2025'
  },
  {
    id: 3,
    name: 'Netflix Subscription',
    amount: -15.49,
    date: 'May 30, 2025'
  },
  {
    id: 4,
    name: 'Electricity Bill',
    amount: -75,
    date: 'May 28, 2025'
  }
])

const receiver = ref('')
const amount = ref('')

const transferMoney = () => {
  alert(
    `Transfer $${amount.value} to ${receiver.value}`
  )
}
</script>

<template>
  <div class="dashboard">

    <!-- SIDEBAR -->
    <aside class="sidebar">

      <h4 class="logo">
        TrustBank
      </h4>

      <ul>

        <li class="active">
          <i class="bi bi-grid"></i>
          Dashboard
        </li>

        <li>
          <i class="bi bi-wallet2"></i>
          Accounts
        </li>

        <li>
          <i class="bi bi-arrow-left-right"></i>
          Transfers
        </li>

        <li>
          <i class="bi bi-credit-card"></i>
          Cards
        </li>

        <li>
          <i class="bi bi-gear"></i>
          Settings
        </li>

      </ul>

    </aside>

    <!-- CONTENT -->
    <div class="content">

      <!-- TOPBAR -->
      <div class="topbar">

        <h4>Dashboard</h4>

        <div class="d-flex align-items-center gap-4">

          <i class="bi bi-search"></i>

          <i class="bi bi-bell"></i>

          <div>
            Hello, Michael
          </div>

        </div>

      </div>

      <!-- SUMMARY -->
      <div class="row g-4">

        <div class="col-md-4">

          <div class="summary-card">

            <small>Total Balance</small>

            <h3>
              ${{ balance.toLocaleString() }}
            </h3>

            <span class="text-success">
              +5.2%
            </span>

          </div>

        </div>

        <div class="col-md-4">

          <div class="summary-card">

            <small>Income</small>

            <h3>
              ${{ income.toLocaleString() }}
            </h3>

          </div>

        </div>

        <div class="col-md-4">

          <div class="summary-card">

            <small>Expenses</small>

            <h3>
              ${{ expenses.toLocaleString() }}
            </h3>

          </div>

        </div>

      </div>

      <!-- SECOND ROW -->
      <div class="row mt-4 g-4">

        <!-- ACCOUNTS -->
        <div class="col-lg-5">

          <div class="card-box">

            <h5>Accounts Overview</h5>

            <div
              v-for="account in accounts"
              :key="account.id"
              class="account-row"
            >
              <div>
                {{ account.name }}
              </div>

              <div>
                **** {{ account.number }}
              </div>

              <div>
                ${{ account.balance }}
              </div>
            </div>

          </div>

        </div>

        <!-- TRANSACTIONS -->
        <div class="col-lg-4">

          <div class="card-box">

            <h5>Recent Transactions</h5>

            <div
              v-for="tx in transactions"
              :key="tx.id"
              class="tx-row"
            >
              <div>
                <strong>{{ tx.name }}</strong>

                <br>

                <small>
                  {{ tx.date }}
                </small>
              </div>

              <div
                :class="
                  tx.amount > 0
                  ? 'text-success'
                  : 'text-danger'
                "
              >
                ${{ tx.amount }}
              </div>

            </div>

          </div>

        </div>

        <!-- TRANSFER -->
        <div class="col-lg-3">

          <div class="card-box">

            <h5>Quick Transfer</h5>

            <input
              v-model="receiver"
              class="form-control mb-3"
              placeholder="Receiver"
            />

            <input
              v-model="amount"
              class="form-control mb-3"
              placeholder="Amount"
            />

            <button
              class="btn btn-primary w-100"
              @click="transferMoney"
            >
              Transfer Now
            </button>

          </div>

        </div>

      </div>

    </div>

  </div>
</template>

<style scoped>
.dashboard{
  display:flex;
  min-height:100vh;
  background:#f4f7fb;
}

.sidebar{
  width:260px;
  background:#072654;
  color:white;
  padding:25px;
}

.logo{
  margin-bottom:40px;
}

.sidebar ul{
  list-style:none;
  padding:0;
}

.sidebar li{
  padding:12px;
  margin-bottom:10px;
  border-radius:10px;
  cursor:pointer;
}

.sidebar li:hover{
  background:#0d3c86;
}

.active{
  background:#0d3c86;
}

.content{
  flex:1;
  padding:25px;
}

.topbar{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:30px;
}

.summary-card{
  background:white;
  border-radius:15px;
  padding:20px;
  box-shadow:0 2px 15px rgba(0,0,0,.08);
}

.card-box{
  background:white;
  border-radius:15px;
  padding:20px;
  box-shadow:0 2px 15px rgba(0,0,0,.08);
}

.account-row,
.tx-row{
  display:flex;
  justify-content:space-between;
  padding:12px 0;
  border-bottom:1px solid #eee;
}
</style>