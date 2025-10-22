-- CreateTable
CREATE TABLE "Vlogs" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "postAt" TIMESTAMP(3) NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "Vlogs_pkey" PRIMARY KEY ("id")
);
