// priority: 5
// =====================================================================
//  RP-сервер 1.20.1 — Классы, Специальности и Профессии
//  Положить в: kubejs/server_scripts/rp_classes.js
//  Логи ошибок: logs/kubejs/server.log
//  Проверка после правок: /kubejs errors  и  /reload
// =====================================================================

// =====================================================================
// 1. БЛОКИРОВКА ИНТЕРАКЦИЙ С БЛОКАМИ ДЛЯ РАЗНЫХ КЛАССОВ
// =====================================================================
BlockEvents.rightClick(event => {
  const { block, player, server } = event;
  
  if (player.creative) return; // Игроки в креативе обходят ограничения

  // -------------------------------------------------------------------
  // КЛАСС: АВТОМЕХАНИК (origins-classes:mechanic)
  // -------------------------------------------------------------------
  
  // Разрешённые верстаки транспорта (доступны только Автомеханику)
  const vehicleBenches = [
    'mts:mts.seatbench', 'mts:seatbench',
    'mts:mts.vehiclebench', 'mts:vehiclebench',
    'mts:mts.wheelbench', 'mts:wheelbench',
    'mts:mts.instrumentbench', 'mts:instrumentbench',
    'mts:mts.enginebench', 'mts:enginebench'
  ];
  
  // Запрещённые верстаки (полный бан для всех классов)
  const bannedBenches = [
    'mts:mts.custombench', 'mts:custombench',
    'mts:mts.decorbench', 'mts:decorbench',
    'mts:mts.gunbench', 'mts:gunbench'
  ];
  
  // Проверка клика по разрешённым верстакам транспорта
  if (vehicleBenches.includes(block.id)) {
    let isMechanic = server.runCommandSilent(`origin has origin ${player.username} origins-classes:class origins-classes:mechanic`);
    if (isMechanic !== 1) {
      player.tell(Text.red("Только Автомеханик может использовать этот верстак для транспорта!"));
      event.cancel();
    }
  }
  
  // Проверка клика по запрещённым верстакам
  if (bannedBenches.includes(block.id)) {
    player.tell(Text.red("Этот верстак заблокирован и запрещён на сервере!"));
    event.cancel();
  }

});

// =====================================================================
// 2. БЛОКИРОВКА КРАФТА РЕЦЕПТОВ ДЛЯ РАЗНЫХ КЛАССОВ
// =====================================================================
/*
ServerEvents.recipes(event => {
  // Вы можете убрать базовые рецепты и добавить новые, требующие определенный класс.
  // Например, если вы хотите сделать так, чтобы только класс "Кузнец" мог крафтить железную броню:
  
  // Шаг 1: Удаляем стандартный рецепт
  // event.remove({ output: 'minecraft:iron_chestplate' })
  
  // Шаг 2: Создаем кастомный рецепт с проверкой через датапак или KubeJS
  // (Обычно крафт рецептов проще ограничивать через верстаки, но можно и кодом)
});
*/

// =====================================================================
// 3. БЛОКИРОВКА ИСПОЛЬЗОВАНИЯ ПРЕДМЕТОВ В РУКАХ ДЛЯ РАЗНЫХ КЛАССОВ
// =====================================================================
ItemEvents.rightClick(event => {
  const { item, player, server } = event;
  
  if (player.creative) return;
  
});
