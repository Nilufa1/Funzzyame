package com.funzzyame.game;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/games")
public class GameController {
    @GetMapping
    public List<GameCatalogItem> catalog() {
        return List.of(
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
        );
    }
}
