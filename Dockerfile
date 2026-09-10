FROM ubuntu:24.04 AS builder

RUN apt-get update && \
    apt-get install -y \
    g++ \
    cmake \
    make \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY . .

RUN cmake -S . -B build
RUN cmake --build build --config Release


FROM ubuntu:24.04

WORKDIR /app

COPY --from=builder /app/build/dsa_visualizer /app/dsa_visualizer
COPY --from=builder /app/public /app/public

EXPOSE 8080

CMD ["./dsa_visualizer"]