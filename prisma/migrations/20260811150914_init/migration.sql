-- CreateTable
CREATE TABLE "Escuderia" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "nacionalidade" TEXT NOT NULL,

    CONSTRAINT "Escuderia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Piloto" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "numero" INTEGER NOT NULL,
    "escuderiaid" INTEGER NOT NULL,

    CONSTRAINT "Piloto_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Piloto" ADD CONSTRAINT "Piloto_escuderiaid_fkey" FOREIGN KEY ("escuderiaid") REFERENCES "Escuderia"("id") ON DELETE CASCADE ON UPDATE CASCADE;
