# Computer networks

## TCP connection setup

A client typically sends a SYN segment to request a connection. The server acknowledges the request and sends its own SYN. The client's final ACK acknowledges the server's SYN.

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    C->>S: SYN
    S->>C: SYN + ACK
    C->>S: ACK
```

## Bits and bytes

| Quantity | Value |
| --- | ---: |
| Payload | 1,500 bytes |
| Link rate | 12,000,000 bits per second |

For a payload of $B$ bytes and a link rate of $R$ bits per second, the time to place the payload on the link is

$$
t = \frac{8B}{R}
$$

```python
payload_bytes = 1500
bits_per_second = 12_000_000
seconds = 8 * payload_bytes / bits_per_second
print(seconds * 1000)  # milliseconds
```

## Review

How long does this payload take to enter the link? Why might delivery take longer?

## Answer

The payload contains 12,000 bits. At 12 million bits per second, serialization takes **1 millisecond**. Header overhead, propagation, processing and queueing can add time.
