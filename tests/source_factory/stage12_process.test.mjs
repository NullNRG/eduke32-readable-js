import test from 'node:test';import assert from 'node:assert/strict';
import {ABIHeap} from '../../runtime/abi.mjs';import {createStdlib} from '../../runtime/stdlib.mjs';
test('getrusage Linux ABI is backed by actual Node resource counters',()=>{
 const heap=new ABIHeap(),s=createStdlib({heap}).symbols,buf=heap.malloc(144);
 const before=process.resourceUsage();assert.equal(s.getrusage(0,buf),0);
 const user=heap.read(buf,'i64')*1000000n+heap.read(buf+8,'i64');
 assert.ok(user>=BigInt(before.userCPUTime));
 const peak=heap.read(buf+32,'i64');
 assert.ok(peak>=BigInt(before.maxRSS)&&peak<=BigInt(process.resourceUsage().maxRSS));
 assert.equal(s.getrusage(-1,buf),-1);
});
test('nanosleep waits on the host and preserves the remainder on success',()=>{
 const heap=new ABIHeap(),s=createStdlib({heap}).symbols;
 const req=heap.calloc(1,16),rem=heap.calloc(1,16);
 heap.write(req,'i64',0n);heap.write(req+8,'i64',1000000n);
 heap.write(rem+8,'i64',567n);
 assert.equal(s.nanosleep(req,rem),0);
 assert.equal(heap.read(rem+8,'i64'),567n);
 const value={tv_sec:0n,tv_nsec:1000000n,[Symbol.for('source-first.original-record-storage/1')]:true};
 const lvalue={__cReference:true,value};
 assert.equal(s.nanosleep(lvalue,lvalue),0);
 assert.equal(value.tv_nsec,1000000n);
 assert.equal(s.nanosleep({__cReference:true,value:{tv_sec:0n,tv_nsec:0n}},null),-1);
 heap.write(req+8,'i64',1000000000n);assert.equal(s.nanosleep(req,rem),-1);
});
test('kill delivers registered C signal in virtual single-process ABI only',()=>{
 const heap=new ABIHeap(),calls=[];const s=createStdlib({heap,callIndirect:(fn,args)=>{calls.push([fn,args]);}}).symbols;
 assert.equal(s.kill(1,0),0);assert.equal(s.kill(999,0),-1);
 s.signal(10,123);assert.equal(s.kill(1,10),0);assert.deepEqual(calls,[[123,[10]]]);
});
