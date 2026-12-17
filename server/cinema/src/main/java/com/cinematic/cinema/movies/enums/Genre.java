package com.cinematic.cinema.movies.enums;

public enum Genre {
    ADVENTURE {
        public String getGenre() {
            return "Adventure";
        }
    },
    COMEDY {
        public String getGenre() {
            return "Comedy";
        }
    },
    DRAMA {
        public String getGenre() {
            return "Drama";
        }
    },
    FANTASY {
        public String getGenre() {
            return "Fantasy";
        }
    },
    HORROR {
        public String getGenre() {
            return "Horror";
        }
    },
    MYSTERY {
        public String getGenre() {
            return "Mystery";
        }
    },
    ROMANCE {
        public String getGenre() {
            return "Romance";
        }
    },
    SCI_FI {
        public String getGenre() {
            return "Science Fiction";
        }
    },
    THRILLER {
        public String getGenre() {
            return "Thriller";
        }
    },
    ACTION {
        public String getGenre() {
            return "Action";
        }
    },
    ANIMATION {
        public String getGenre() {
            return "Animation";
        }
    },
    DOCUMENTARY {
        public String getGenre() {
            return "Documentary";
        }
    },
    MUSICAL {
        public String getGenre() {
            return "Musical";
        }
    },
    WESTERN {
        public String getGenre() {
            return "Western";
        }
    },
    BIOGRAPHY {
        public String getGenre() {
            return "Biography";
        }
    },
    HISTORY {
        public String getGenre() {
            return "History";
        }
    },
    CRIME {
        public String getGenre() {
            return "Crime";
        }
    },
    FAMILY {
        public String getGenre() {
            return "Family";
        }
    },
    ADULT {
        public String getGenre() {
            return "Adult";
        }
    },
    OTHER {
        public String getGenre() {
            return "Other";
        }
    };

    public abstract String getGenre();
}
