package com.funzzyame.game;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/games")
public class GameController {
    private final GameCatalogService catalogService;

    public GameController(GameCatalogService catalogService) {
        this.catalogService = catalogService;
    }

    @GetMapping
    public List<GameCatalogItem> catalog() {
        return catalogService.catalog();
    }
}
