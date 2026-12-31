package com.funzzyame.game;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

@Component
public class GameCatalogInitializer implements ApplicationRunner {
    private final GameCatalogService catalogService;

    public GameCatalogInitializer(GameCatalogService catalogService) {
        this.catalogService = catalogService;
    }

    @Override
    public void run(ApplicationArguments args) {
        catalogService.seedCatalog();
    }
}
