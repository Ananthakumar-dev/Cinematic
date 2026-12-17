package com.cinematic.cinema.movies.enums;

public enum MovieStatus {
    RELEASED {
        public String getStatus() {
            return "Released";
        }
    },
    NOT_RELEASED {
        public String getStatus() {
            return "Not Released";
        }
    },
    CANCELLED {
        public String getStatus() {
            return "Cancelled";
        }
    },
    POSTPONED {
        public String getStatus() {
            return "Postponed";
        }
    },
    IN_PRODUCTION {
        public String getStatus() {
            return "In Production";
        }
    },
    POST_PRODUCTION {
        public String getStatus() {
            return "Post Production";
        }
    }
}
