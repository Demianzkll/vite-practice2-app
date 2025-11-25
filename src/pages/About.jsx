export function About(){
    return (
    <section class="bg-white p-8 rounded-lg shadow">
      <h1 class="text-3xl font-bold mb-6">Про проект 📚</h1>

      <div class="space-y-4 text-gray-700">
        <p>Це демонстраційний проект для навчання студентів.</p>

        <div>
          <h2 class="text-xl font-bold mb-2">Використані технології:</h2>
          <ul class="list-disc list-inside space-y-1">
            <li>Vite - швидка збірка</li>
            <li>Tailwind CSS v4 - стилізація</li>
            <li>Vanilla JavaScript - інтерактивність</li>
            <li>ES модулі - компоненти</li>
          </ul>
        </div>
      </div>
    </section>
    )
}