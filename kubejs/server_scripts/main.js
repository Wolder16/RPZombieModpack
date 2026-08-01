ServerEvents.recipes(event => {

  // =====================================================================
  // 1. Ограничение крафта ОП/РП-читерских предметов ванили
  // =====================================================================
  // Примечание: Эндер-сундук теперь банится полностью по просьбе пользователя
  event.remove({ output: 'minecraft:recovery_compass' }) // бесплатный поиск места смерти

  // =====================================================================
  // 2. TACZ: удаление крафта стандартного стола tacz:gun_smith_table
  //    Пользователь использует уникальные столы под крафт оружия,
  //    патронов и обвесов (как показано на картинке).
  // =====================================================================
  event.remove({ output: 'tacz:gun_smith_table' })

  // =====================================================================
  // 3. Баланс Ex Deorum: Удаление ведьминской воды, незерака, чернита,
  //    эндерняка и торта Энда для контроля ресурсов на ограниченной карте.
  // =====================================================================
  
  // 3.1. Удаление ведьминской воды (Witch Water)
  event.remove({ output: 'exdeorum:witch_water_bucket' })
  event.remove({ output: 'exdeorum:porcelain_witch_water_bucket' })
  event.remove({ id: /.*witch_water.*/ }) // удаляем любые рецепты смешивания/превращения ведьминой воды

  // 3.2. Удаление дробления молотом незерака и чернита
  event.remove({ type: 'exdeorum:hammer', input: 'minecraft:netherrack' })
  event.remove({ type: 'exdeorum:hammer', input: 'minecraft:blackstone' })

  // 3.3. Удаление просеивания (Sifting) раздробленного незерака и чернита
  event.remove({ type: 'exdeorum:sieve', input: 'exdeorum:crushed_netherrack' })
  event.remove({ type: 'exdeorum:sieve', input: 'exdeorum:crushed_blackstone' })

  // 3.4. Удаление крафта, дробления и просеивания эндерняка (End Stone)
  event.remove({ output: 'minecraft:end_stone' }) // удаляет смешивание лавы и светопыли в бочке
  event.remove({ type: 'exdeorum:hammer', input: 'minecraft:end_stone' })
  event.remove({ type: 'exdeorum:sieve', input: 'exdeorum:crushed_end_stone' })

  // 3.5. Удаление рецепта торта Энда (End Cake)
  event.remove({ output: 'exdeorum:end_cake' })

  // =====================================================================
  // 4. Компенсация ресурсов: Кварц перемещается в просеивание обычного песка
  //    (с увеличением шанса в зависимости от качества сетки)
  // =====================================================================
  const quartzMeshes = [
    { id: 'exdeorum:flint_mesh', chance: 0.03 },  // Кремневая сетка — 3%
    { id: 'exdeorum:iron_mesh', chance: 0.08 },   // Железная сетка — 8%
    { id: 'exdeorum:golden_mesh', chance: 0.15 },  // Золотая сетка — 15%
    { id: 'exdeorum:diamond_mesh', chance: 0.25 }  // Алмазная сетка — 25%
  ];

  quartzMeshes.forEach(mesh => {
    event.custom({
      type: 'exdeorum:sieve',
      ingredient: {
        item: 'minecraft:sand'
      },
      mesh: {
        item: mesh.id
      },
      result: {
        count: 1,
        id: 'minecraft:quartz'
      },
      result_amount: {
        type: 'minecraft:binomial',
        n: 1.0,
        p: mesh.chance
      }
    });
  });

})

// =====================================================================
// 5. Безопасная блокировка спавна ванильных мобов (KubeJS)
//    Исправляет критический баг ZAC 1.1.0, из-за которого при
//    использовании встроенного блоклиста ZAC вообще переставали
//    спавниться зомби. Теперь ZAC-блоклист пустой, а спавн
//    блокирует быстрый и надёжный скрипт KubeJS.
// =====================================================================
EntityEvents.spawned(event => {
  if (event.level.clientSide) return;
  
  const { entity } = event;
  const entityId = entity.type;
  
  // Список запрещённых мобов (оригинальный блоклист)
  const bannedMobs = [
    'minecraft:skeleton',
    'minecraft:creeper',
    'minecraft:spider',
    'minecraft:enderman',
    'minecraft:slime'
  ];
  
  if (bannedMobs.includes(entityId)) {
    event.cancel();
  }
});
