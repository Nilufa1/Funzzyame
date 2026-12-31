package com.funzzyame.game;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import com.funzzyame.security.SecurityConfig;

import java.util.List;

import static org.mockito.Mockito.when;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(GameController.class)
@Import(SecurityConfig.class)
class GameControllerTest {
    @Autowired MockMvc mockMvc;

    @MockitoBean
    GameCatalogService catalogService;

    @Test
    void returnsGameCatalog() throws Exception {
        when(catalogService.catalog()).thenReturn(List.of(
            new GameCatalogItem("vita", "Vita", "Adventure")
        ));

        mockMvc.perform(get("/api/games"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(1))
            .andExpect(jsonPath("$[0].id").value("vita"))
            .andExpect(jsonPath("$[0].title").value("Vita"))
            .andExpect(jsonPath("$[0].category").value("Adventure"));
    }
}
