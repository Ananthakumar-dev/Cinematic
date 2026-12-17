package com.cinematic.cinema.movies.enums;

public enum MovieCertification {
    U {
        public String getCert() {
            return "U";
        }
    },
    UA {
        public String getCert() {
            return "U/A";
        }
    },
    A {
        public String getCert() {
            return "A";
        }
    },
    R {
        public String getCert() {
            return "R";
        }
    },
    THIRTEEN_PLUS {
        public String getCert() {
            return "13+";
        }
    },
    SIXTEEN_PLUS {
        public String getCert() {
            return "16+";
        }
    },
    EIGHTEEN_PLUS {
        public String getCert() {
            return "18+";
        }
    },
    UA_THIRTEEN_PLUS {
        public String getCert() {
            return "U/A 13+";
        }
    },
    UA_SIXTEEN_PLUS {
        public String getCert() {
            return "U/A 16+";
        }
    },
    UA_EIGHTEEN_PLUS {
        public String getCert() {
            return "U/A 18+";
        }
    },
    Not_Certified {
        public String getCert() {
            return "Not Certified";
        }
    };

    public abstract String getCert();
}
