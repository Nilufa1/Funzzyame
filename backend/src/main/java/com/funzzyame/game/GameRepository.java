package com.funzzyame.game;

import org.springframework.data.jpa.repository.JpaRepository;

public interface GameRepository extends JpaRepository<GameCatalogItem, String> {}
