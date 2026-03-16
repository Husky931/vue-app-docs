<template>
  <SectionCard>
    <template #title>Wallet</template>

    <div class="grid md:grid-cols-3 gap-6 mb-8">
      <!-- Current Values -->
      <div class="col-span-1">
        <h3 class="text-xl font-semibold mb-4 text-green-400">Current Values</h3>
        <div class="space-y-4">
          <div class="bg-green-500/10 rounded-lg p-6 text-center">
            <div class="text-sm text-green-400 font-semibold mb-1">Available Balance</div>
            <div class="text-3xl font-bold text-green-300">$125.75</div>
          </div>
          <div class="bg-blue-500/10 rounded-lg p-4 text-center">
            <div class="text-sm text-blue-400 font-semibold mb-1">Pending</div>
            <div class="text-xl font-bold text-blue-300">$45.00</div>
            <p class="text-xs text-blue-400/70 mt-1">2 tasks under review</p>
          </div>
          <div class="bg-purple-500/10 rounded-lg p-4 text-center">
            <div class="text-sm text-purple-400 font-semibold mb-1">Total Earned</div>
            <div class="text-xl font-bold text-purple-300">$1,230.50</div>
            <p class="text-xs text-purple-400/70 mt-1">Since joining</p>
          </div>
        </div>
      </div>

      <!-- Transaction History -->
      <div class="col-span-2">
        <h3 class="text-xl font-semibold mb-4 text-blue-400">Transaction History</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="flex items-center space-x-3 mb-4">
            <select class="p-2 border border-[#3f4147] bg-[#313338] text-[#f2f3f5] rounded-lg text-sm">
              <option>All Transactions</option>
              <option>Earnings</option>
              <option>Payouts</option>
              <option>Bounties</option>
            </select>
            <select class="p-2 border border-[#3f4147] bg-[#313338] text-[#f2f3f5] rounded-lg text-sm">
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>All time</option>
            </select>
          </div>
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-[#313338]">
                <th class="p-3 text-left font-semibold text-[#dbdee1]">Date</th>
                <th class="p-3 text-left font-semibold text-[#dbdee1]">Description</th>
                <th class="p-3 text-left font-semibold text-[#dbdee1]">Type</th>
                <th class="p-3 text-right font-semibold text-[#dbdee1]">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="tx in transactions" :key="tx.id" class="border-t border-[#3f4147]">
                <td class="p-3 text-[#72767d]">{{ tx.date }}</td>
                <td class="p-3 font-medium text-[#f2f3f5]">{{ tx.description }}</td>
                <td class="p-3">
                  <span class="px-2 py-0.5 rounded text-xs" :class="tx.typeClass">{{ tx.type }}</span>
                </td>
                <td class="p-3 text-right font-semibold" :class="tx.amountClass">{{ tx.amount }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Wallet Management -->
    <div>
      <h3 class="text-xl font-semibold mb-4 text-orange-400">Wallet Management</h3>
      <div class="grid md:grid-cols-3 gap-6">
        <div class="p-4 bg-green-50 rounded-lg">
          <h4 class="font-semibold text-green-800 mb-2"><i class="fas fa-money-bill-wave mr-2"></i>Monthly Payouts</h4>
          <p class="text-sm text-green-700 mb-2">Payouts are processed <strong>monthly</strong> by the admin team off-platform (PayPal / WeChat). There is no in-app withdrawal.</p>
          <p class="text-sm text-green-700">When the admin settles your payout, it will appear in your transaction history as a <strong>"Payout"</strong> entry.</p>
        </div>
        <div class="p-4 bg-blue-500/10 rounded-lg">
          <h4 class="font-semibold text-blue-400 mb-2"><i class="fas fa-chart-line mr-2"></i>Earnings Summary</h4>
          <ul class="text-sm text-blue-300 space-y-1">
            <li>• This month: <strong>$325.00</strong></li>
            <li>• Last month: <strong>$280.50</strong></li>
            <li>• Tasks completed: <strong>14</strong></li>
            <li>• Avg per task: <strong>$23.21</strong></li>
          </ul>
        </div>
        <div class="p-4 bg-red-500/10 rounded-lg">
          <h4 class="font-semibold text-red-400 mb-2"><i class="fas fa-cog mr-2"></i>Admin: Payment Processing</h4>
          <ul class="text-sm text-red-300 space-y-1">
            <li>• Audit all wallet balances</li>
            <li>• Process batch payouts</li>
            <li>• Mark individual payouts as settled</li>
            <li>• Issue manual adjustments</li>
          </ul>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

const transactions = ref([
  { id: 1, date: '2025-03-01', description: 'Voice Recording #42 approved', type: 'Earning', amount: '+$25.00', typeClass: 'bg-green-500/20 text-green-300', amountClass: 'text-green-400' },
  { id: 2, date: '2025-02-28', description: 'Video Acting #15 approved', type: 'Earning', amount: '+$45.00', typeClass: 'bg-green-500/20 text-green-300', amountClass: 'text-green-400' },
  { id: 3, date: '2025-02-25', description: 'Monthly payout settled (PayPal)', type: 'Payout', amount: '-$200.00', typeClass: 'bg-orange-100 text-orange-700', amountClass: 'text-red-600' },
  { id: 4, date: '2025-02-22', description: 'Special bounty: Mandarin VO', type: 'Bounty', amount: '+$75.00', typeClass: 'bg-purple-500/20 text-purple-300', amountClass: 'text-green-400' },
  { id: 5, date: '2025-02-20', description: 'Translation #28 approved', type: 'Earning', amount: '+$30.00', typeClass: 'bg-green-500/20 text-green-300', amountClass: 'text-green-400' },
]);
</script>
