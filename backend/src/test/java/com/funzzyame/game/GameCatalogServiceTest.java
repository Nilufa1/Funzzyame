package com.funzzyame.game;

import java.util.List;
import java.util.stream.StreamSupport;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class GameCatalogServiceTest {
    @Test
    void catalogReturnsRepositoryEntries() {
        GameRepository repository = mock(GameRepository.class);
        List<GameCatalogItem> entries = List.of(
            new GameCatalogItem("vita", "Vita", "Adventure")
        );
        when(repository.findAll()).thenReturn(entries);

        GameCatalogService service = new GameCatalogService(repository);

        assertEquals(entries, service.catalog());
        verify(repository).findAll();
    }

    @Test
    void seedsCatalogWhenRepositoryIsEmpty() {
        GameRepository repository = mock(GameRepository.class);
        when(repository.count()).thenReturn(0L);
        GameCatalogService service = new GameCatalogService(repository);

        service.seedCatalog();

        verify(repository).saveAll(org.mockito.ArgumentMatchers.argThat(items ->
            StreamSupport.stream(items.spliterator(), false).count() == 10
        ));
    }

    @Test
    void doesNotSeedCatalogWhenRepositoryIsPopulated() {
        GameRepository repository = mock(GameRepository.class);
        when(repository.count()).thenReturn(1L);
        GameCatalogService service = new GameCatalogService(repository);

        service.seedCatalog();

        verify(repository).count();
        verify(repository, org.mockito.Mockito.never()).saveAll(org.mockito.ArgumentMatchers.any());
    }
}
