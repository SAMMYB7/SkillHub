package com.skillhub.gateway.config;

import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class AuthHeaderForwarder {

    @Bean
    public GlobalFilter forwardAuthHeaderFilter() {
        return (exchange, chain) -> {
            String auth = exchange.getRequest().getHeaders().getFirst("Authorization");

            return chain.filter(
                exchange.mutate()
                        .request(r -> {
                            if (auth != null && !auth.isBlank()) {
                                r.header("Authorization", auth);
                            }
                        })
                        .build()
            );
        };
    }
}
