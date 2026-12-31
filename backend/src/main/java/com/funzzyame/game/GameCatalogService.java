package com.funzzyame.game;

import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class GameCatalogService {
    private final GameRepository repository;

    public GameCatalogService(GameRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<GameCatalogItem> catalog() {
        return repository.findAll();
    }

    @Transactional
    public void seedCatalog() {
        if (repository.count() > 0) return;

        repository.saveAll(List.of(
            new GameCatalogItem("block-blast", "Block Blast", "Puzzle"),
            new GameCatalogItem("eight-ball-pool", "8-Ball Pool", "Sports"),
            new GameCatalogItem("tic-tac-toe", "Tic-Tac-Toe", "Classic"),
            new GameCatalogItem("memory-match", "Memory Match", "Puzzle"),
            new GameCatalogItem("vita", "Vita", "Adventure"),
            new GameCatalogItem("patches", "Patches", "Strategy"),
            new GameCatalogItem("connect-colors", "Connect Colors", "Puzzle"),
            new GameCatalogItem("snake-ladder", "Snake & Ladder", "Board"),
            new GameCatalogItem("basketball", "Basketball", "Sports"),
            new GameCatalogItem("cs-quiz", "CS Quiz", "Quiz")
        ));
    }
}
