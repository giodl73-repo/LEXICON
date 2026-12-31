# Hypervisors, exokernels and the hardware boundary

A hypervisor presents a virtual machine to a guest operating system. An exokernel gives protected access to low-level resources so that application libraries can implement operating-system abstractions. Both arrange for programs to share a computer. Their clients receive different interfaces.

## Who builds the abstraction?

A guest operating system can run its own memory manager on what it sees as a machine with processors, memory and devices. The hypervisor mediates the guest’s use of the underlying resources. In the MIT exokernel design, applications can choose library operating systems with different policies. The small kernel still controls which resources each can use.

## One disk, several choices

Consider two applications with very different caching requirements. In separate virtual machines, each can bring a guest system with its own policy. An exokernel design can move the choice into libraries using protected blocks. The architectural question is where the choice sits. Neither description gives a performance result without a workload and an implementation.

## Change one thing

An application uses a familiar file interface. Does that rule out an exokernel beneath it?

A library can supply familiar files on top of lower-level resources. Inspect what the kernel exports to that library.

## Follow the Tables

- [System Composition, Architecture, Capability, Interface, and Dependency](../../../../tables/entries/system-composition-dependency.md) · `interface`
- [Software Module, Service, and Resource](../../../../tables/entries/software-module-service-resource.md) · `resource`
- [Operational Resource, Capacity, Demand, and Allocation](../../../../tables/entries/operational-resource-capacity-demand.md) · `allocation`

## Sources

- [Engler, Kaashoek and O’Toole · Exokernel architecture](https://pdos.csail.mit.edu/6.828/2018/readings/engler95exokernel.pdf)
- [Red Hat · Virtual machines](https://www.redhat.com/en/topics/virtualization/what-is-a-virtual-machine)
